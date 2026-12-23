CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = collect_checkpoint.cpp delivery_dispatch.cpp prune_index.cpp resolve_bundle.cpp server_main.cpp summarize_delivery.cpp summarize_receipt.cpp verify_snapshot.cpp
TARGET  = delivery_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
