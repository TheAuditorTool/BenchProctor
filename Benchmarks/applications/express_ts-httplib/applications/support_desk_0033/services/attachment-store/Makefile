CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_header.cpp archive_digest.cpp archive_ledger.cpp attachment_store.cpp collect_header.cpp collect_policy.cpp format_bundle.cpp format_ledger.cpp server_main.cpp
TARGET  = attachment_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
