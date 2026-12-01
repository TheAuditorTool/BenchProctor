CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp enrich_roster.cpp format_escalation.cpp httplib_impl.cpp normalize_digest.cpp reconcile_macro.cpp server_main.cpp sla_check.cpp validate_schedule.cpp verify_roster.cpp
TARGET  = sla_check

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
