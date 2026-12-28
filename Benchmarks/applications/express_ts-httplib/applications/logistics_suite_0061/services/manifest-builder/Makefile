CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_ledger.cpp build_schedule.cpp collect_checkpoint.cpp export_window.cpp manifest_build.cpp merge_record.cpp reconcile_threshold.cpp rotate_config.cpp server_main.cpp
TARGET  = manifest_build

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
