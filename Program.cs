using Microsoft.EntityFrameworkCore;
using NorthwindTradersAPI;
using NorthwindTradersAPI.DAL;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
var connStr = builder.Configuration.GetConnectionString("NorthwindConnection");

builder.Services.AddDbContext<NorthwindDbContext>(
    options => options.UseSqlServer(connStr)
    .UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking));

builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.AddScoped<TokenValidator>();



builder.Services.AddCors(config =>
{
    config.AddPolicy("AllowAll", options =>
    {
        options
        .WithOrigins("http://www.capgemini.com", "http://localhost:4200", "http://localhost:11500")
        .AllowAnyOrigin()
        .AllowAnyMethod()
        .AllowAnyHeader();
    });
});

builder.Services.AddControllers(options => {
    options.Filters.Add(new CustomAuthorizationAttribute());
});


// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors(policyName: "AllowAll");


app.UseAuthorization();

app.MapControllers();

app.Run();
