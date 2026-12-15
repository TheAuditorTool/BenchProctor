CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp archive_record.cpp audit_index.cpp build_policy.cpp collect_rule.cpp decision_record.cpp fetch_index.cpp prune_header.cpp prune_threshold.cpp server_main.cpp
TARGET  = decision_record

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
