CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp capture_settle.cpp fetch_checkpoint.cpp httplib_impl.cpp load_ledger.cpp normalize_header.cpp prune_threshold.cpp reconcile_receipt.cpp server_main.cpp validate_checkpoint.cpp
TARGET  = capture_settle

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
