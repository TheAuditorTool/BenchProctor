CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_schedule.cpp compact_manifest.cpp device_enroll.cpp prune_policy.cpp resolve_config.cpp resolve_token.cpp server_main.cpp validate_summary.cpp
TARGET  = device_enroll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
