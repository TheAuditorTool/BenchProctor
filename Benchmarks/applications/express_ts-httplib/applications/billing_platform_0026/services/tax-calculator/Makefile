CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_batch.cpp app_db.cpp audit_receipt.cpp compact_index.cpp compact_threshold.cpp resolve_config.cpp server_main.cpp summarize_batch.cpp tax_rate.cpp
TARGET  = tax_rate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
