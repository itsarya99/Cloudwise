# Viva Questions and Answers

## What is CloudWise?

CloudWise is a full-stack educational application that recommends cloud models, estimates fictional costs, and simulates auto-scaling.

## What is IaaS?

Infrastructure as a Service provides virtual machines, storage, and networking. The customer manages the operating system and applications.

## What is PaaS?

Platform as a Service provides a managed runtime and platform. Developers focus on application code while the provider manages most infrastructure.

## What is SaaS?

Software as a Service delivers a complete application over the internet. Users usually only configure and use it.

## What is the difference between public and private cloud?

Public cloud resources are shared by many customers. Private cloud resources are dedicated to one organization and offer stronger control.

## What is hybrid cloud?

Hybrid cloud combines private and public cloud environments so workloads can move between them.

## How does the service recommendation work?

The backend examines expertise, control, maintenance, security, budget, and application type. Strong expertise and high control favor IaaS. Low maintenance needs favor SaaS. Other cases favor PaaS.

## How is the cost calculated?

The backend multiplies VM count, VM hours, and the fictional hourly rate. It also adds storage, transfer, and database costs.

## How does auto-scaling work?

The simulator generates 24 hourly CPU and traffic values. CPU above 70% increases instances. CPU below 30% decreases instances, while respecting minimum and maximum limits.

## Does the project create real cloud instances?

No. It only simulates scaling. The project does not connect to a real cloud provider.

## Why is MongoDB used?

MongoDB Atlas stores activity records such as recommendations, cost calculations, and scaling simulations. The application can still run without a database connection.

## Why are frontend and backend separate?

The frontend handles the interface and charts. The backend handles validation and calculation. This separation makes the project easier to test and deploy.
