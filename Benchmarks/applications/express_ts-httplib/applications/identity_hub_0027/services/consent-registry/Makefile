CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lsqlite3 -lxml2 -pthread
SOURCES = annotate_session.cpp app_db.cpp consent_record.cpp export_session.cpp fetch_manifest.cpp merge_schedule.cpp prune_window.cpp reconcile_digest.cpp server_main.cpp summarize_session.cpp
TARGET  = consent_record

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
