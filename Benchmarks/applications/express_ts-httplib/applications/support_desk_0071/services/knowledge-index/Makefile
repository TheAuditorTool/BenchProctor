CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp archive_manifest.cpp audit_threshold.cpp compact_record.cpp compact_summary.cpp knowledge_search.cpp merge_record.cpp reconcile_snapshot.cpp resolve_summary.cpp server_main.cpp
TARGET  = knowledge_search

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
