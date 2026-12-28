CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -pthread
SOURCES = address_validate.cpp app_db.cpp compact_waybill.cpp enrich_receipt.cpp merge_header.cpp normalize_checkpoint.cpp publish_digest.cpp render_policy.cpp server_main.cpp summarize_receipt.cpp
TARGET  = address_validate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
