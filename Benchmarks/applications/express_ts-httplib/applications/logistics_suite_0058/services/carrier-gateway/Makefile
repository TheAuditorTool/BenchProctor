CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = carrier_dispatch.cpp format_snapshot.cpp prune_manifest.cpp reconcile_snapshot.cpp resolve_index.cpp rotate_receipt.cpp server_main.cpp verify_record.cpp
TARGET  = carrier_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
