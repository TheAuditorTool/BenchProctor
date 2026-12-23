CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = alert_route.cpp annotate_profile.cpp app_db.cpp collect_threshold.cpp compact_config.cpp export_threshold.cpp load_manifest.cpp prune_trace.cpp reconcile_snapshot.cpp server_main.cpp
TARGET  = alert_route

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
