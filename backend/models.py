from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from .db import Base


class Company(Base):
__tablename__ = "companies"
id = Column(Integer, primary_key=True)
name = Column(String, nullable=False)
address = Column(String, nullable=True)
city = Column(String, nullable=True)
state = Column(String, nullable=True)
postal = Column(String, nullable=True)
country = Column(String, nullable=True)


class Invoice(Base):
__tablename__ = "invoices"
id = Column(Integer, primary_key=True)
created_at = Column(DateTime, default=datetime.utcnow)
company_id = Column(Integer, ForeignKey("companies.id"))
invoice_to = Column(String, nullable=True)
payable_to = Column(String, nullable=True)
tax_rate = Column(Float, default=15.0) # percent


company = relationship("Company")
items = relationship("Item", cascade="all, delete-orphan")


class Item(Base):
__tablename__ = "items"
id = Column(Integer, primary_key=True)
invoice_id = Column(Integer, ForeignKey("invoices.id"))
description = Column(String, nullable=True)
units = Column(Float, default=0)
price = Column(Float, default=0)
discount_pct = Column(Float, default=0) # percent 0..100