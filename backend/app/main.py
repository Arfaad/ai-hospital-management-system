from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.core.config import settings
from app.core.database import init_db
from app.common.exceptions import ResourceNotFoundException, DuplicateResourceException, UnauthorizedException, ForbiddenException, BusinessException

from app.auth.router import router as auth_router
from app.department.router import router as dept_router
from app.patient.router import router as patient_router
from app.doctor.router import router as doctor_router
from app.appointment.router import router as appt_router
from app.consultation.router import router as cons_router
from app.consultation.router import record_router

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="AI Hospital Management System (AI HMS) v1.0.0 Backend API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

@app.exception_handler(ResourceNotFoundException)
async def not_found_handler(request: Request, exc: ResourceNotFoundException):
    return JSONResponse(status_code=404, content={"success": False, "message": exc.message, "data": None})

@app.exception_handler(DuplicateResourceException)
async def duplicate_handler(request: Request, exc: DuplicateResourceException):
    return JSONResponse(status_code=409, content={"success": False, "message": exc.message, "data": None})

@app.exception_handler(UnauthorizedException)
async def unauth_handler(request: Request, exc: UnauthorizedException):
    return JSONResponse(status_code=401, content={"success": False, "message": exc.message, "data": None})

@app.exception_handler(ForbiddenException)
async def forbidden_handler(request: Request, exc: ForbiddenException):
    return JSONResponse(status_code=403, content={"success": False, "message": exc.message, "data": None})

@app.exception_handler(BusinessException)
async def business_handler(request: Request, exc: BusinessException):
    return JSONResponse(status_code=400, content={"success": False, "message": exc.message, "data": None})

app.include_router(auth_router, prefix="/api/v1")
app.include_router(dept_router, prefix="/api/v1")
app.include_router(patient_router, prefix="/api/v1")
app.include_router(doctor_router, prefix="/api/v1")
app.include_router(appt_router, prefix="/api/v1")
app.include_router(cons_router, prefix="/api/v1")
app.include_router(record_router, prefix="/api/v1")
