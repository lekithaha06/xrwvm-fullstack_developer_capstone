from .models import CarMake, CarModel


def initiate():
    makes = [("NISSAN", "Japanese technology"), ("Mercedes", "German technology"),
             ("Audi", "German technology"), ("Kia", "Korean technology"),
             ("Toyota", "Japanese technology")]
    inst = [CarMake.objects.create(name=n, description="Great cars. " + d) for n, d in makes]
    models_data = [("Pathfinder", "SUV", 0), ("Qashqai", "SUV", 0), ("A-Class", "SUV", 1),
                   ("C-Class", "SUV", 1), ("A6", "SUV", 2), ("A4", "SUV", 2),
                   ("Sorrento", "SUV", 3), ("Carnival", "SUV", 3),
                   ("Cruiser", "SUV", 4), ("Camry", "SEDAN", 4)]
    for name, typ, i in models_data:
        CarModel.objects.create(name=name, car_make=inst[i], type=typ, year=2023)
