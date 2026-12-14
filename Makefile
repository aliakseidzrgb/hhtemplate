###############################
# Common defaults/definitions #
###############################

# Checks two given strings for equality.
eq = $(if $(or $(1),$(2)),$(and $(findstring $(1),$(2)),\
                                $(findstring $(2),$(1))),1)

###########
# Aliases #
###########


up: docker.up
down: docker.down
logs: docker.logs
ps: docker.ps
restart: docker.restart


###################
# Docker commands #
###################

# Stop Docker Compose environment and remove all related containers.
#
# Usage:
#	make docker.down

docker.down:
	-docker compose down --remove-orphans


# Run Docker Compose environment.
#
# Usage:
#	make docker.up [( [background=no]
#	                | background=yes [log=(no|yes)] )]

docker.up: docker compose up --build --scale app=2


docker.logs:
	docker compose logs -f

docker.ps:
	docker compose ps

docker.restart:
	docker compose restart

##################
# .PHONY section #
##################

.PHONY: up down logs ps
