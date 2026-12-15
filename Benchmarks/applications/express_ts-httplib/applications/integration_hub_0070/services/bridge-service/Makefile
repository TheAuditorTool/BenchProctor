CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_bundle.cpp build_batch.cpp fetch_batch.cpp normalize_checkpoint.cpp prune_manifest.cpp queue_bridge.cpp server_main.cpp verify_connector.cpp
TARGET  = queue_bridge

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
