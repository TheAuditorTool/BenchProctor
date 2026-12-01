CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_digest.cpp compact_index.cpp dunning_notice.cpp format_bundle.cpp httplib_impl.cpp normalize_snapshot.cpp prune_charge.cpp server_main.cpp verify_ledger.cpp
TARGET  = dunning_notice

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
