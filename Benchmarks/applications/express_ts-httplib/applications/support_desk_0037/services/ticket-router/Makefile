CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lrabbitmq -lsqlite3 -pthread
SOURCES = app_db.cpp export_escalation.cpp format_profile.cpp merge_report.cpp reconcile_manifest.cpp server_main.cpp summarize_config.cpp summarize_threshold.cpp ticket_route.cpp validate_digest.cpp
TARGET  = ticket_route

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
