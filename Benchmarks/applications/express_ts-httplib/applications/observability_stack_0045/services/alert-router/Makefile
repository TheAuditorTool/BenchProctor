CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = alert_route.cpp annotate_manifest.cpp app_db.cpp archive_policy.cpp compact_alert.cpp normalize_threshold.cpp rotate_bundle.cpp server_main.cpp summarize_summary.cpp validate_ledger.cpp
TARGET  = alert_route

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
