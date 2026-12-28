CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp audit_config.cpp deploy_run.cpp enrich_roster.cpp export_summary.cpp publish_roster.cpp reconcile_artifact.cpp server_main.cpp validate_threshold.cpp
TARGET  = deploy_run

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
