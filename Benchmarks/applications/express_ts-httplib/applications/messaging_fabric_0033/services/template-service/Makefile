CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = collect_checkpoint.cpp merge_message.cpp merge_record.cpp merge_subscription.cpp publish_batch.cpp reconcile_delivery.cpp rotate_ledger.cpp server_main.cpp template_compose.cpp
TARGET  = template_compose

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
