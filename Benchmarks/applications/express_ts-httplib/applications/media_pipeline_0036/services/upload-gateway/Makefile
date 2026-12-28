CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2 -I/usr/include/postgresql
LDLIBS  = -lhiredis -lpq -lxml2 -pthread
SOURCES = asset_upload.cpp collect_record.cpp compact_schedule.cpp format_snapshot.cpp load_index.cpp prune_record.cpp resolve_schedule.cpp server_main.cpp
TARGET  = asset_upload

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
