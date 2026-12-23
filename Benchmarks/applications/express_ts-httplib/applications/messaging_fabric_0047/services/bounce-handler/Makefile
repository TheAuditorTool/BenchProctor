CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp bounce_record.cpp enrich_header.cpp enrich_subscription.cpp fetch_subscription.cpp load_receipt.cpp merge_bundle.cpp merge_message.cpp server_main.cpp summarize_snapshot.cpp
TARGET  = bounce_record

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
