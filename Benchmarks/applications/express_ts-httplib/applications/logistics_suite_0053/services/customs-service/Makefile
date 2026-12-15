CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_bundle.cpp audit_config.cpp compact_carrier.cpp customs_declare.cpp format_manifest.cpp reconcile_schedule.cpp rotate_bundle.cpp server_main.cpp summarize_header.cpp
TARGET  = customs_declare

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
