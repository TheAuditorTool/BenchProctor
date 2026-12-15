CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = audit_digest.cpp export_receipt.cpp fetch_batch.cpp fetch_mandate.cpp publish_receipt.cpp reconcile_batch.cpp server_main.cpp verify_summary.cpp
TARGET  = reconcile_batch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
