CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = annotate_ledger.cpp app_db.cpp build_bundle.cpp export_record.cpp order_lookup.cpp prune_fulfillment.cpp rotate_manifest.cpp rotate_snapshot.cpp server_main.cpp
TARGET  = order_lookup

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
