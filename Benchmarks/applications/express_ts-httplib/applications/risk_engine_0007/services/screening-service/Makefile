CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_record.cpp audit_report.cpp export_manifest.cpp load_snapshot.cpp publish_threshold.cpp reconcile_screening.cpp resolve_record.cpp screening_run.cpp server_main.cpp
TARGET  = screening_run

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
