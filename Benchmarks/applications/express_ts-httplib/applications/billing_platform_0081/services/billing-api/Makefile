CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2 -I/usr/include/postgresql
LDLIBS  = -lpq -lxml2 -pthread
SOURCES = collect_config.cpp compact_bundle.cpp compact_summary.cpp invoice_intake.cpp merge_ledger.cpp prune_policy.cpp prune_summary.cpp server_main.cpp summarize_statement.cpp
TARGET  = invoice_intake

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
