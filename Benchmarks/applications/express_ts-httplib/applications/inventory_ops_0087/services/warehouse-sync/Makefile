CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_stock.cpp archive_checkpoint.cpp format_supplier.cpp normalize_receipt.cpp publish_allocation.cpp rotate_config.cpp server_main.cpp verify_snapshot.cpp warehouse_sync.cpp
TARGET  = warehouse_sync

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
