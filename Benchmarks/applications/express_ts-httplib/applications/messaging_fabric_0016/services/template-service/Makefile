CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = format_delivery.cpp prune_receipt.cpp reconcile_delivery.cpp reconcile_header.cpp server_main.cpp template_compose.cpp validate_batch.cpp verify_index.cpp
TARGET  = template_compose

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
