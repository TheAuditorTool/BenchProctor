CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp archive_batch.cpp build_policy.cpp field_mapping.cpp httplib_impl.cpp load_mapping.cpp merge_record.cpp normalize_receipt.cpp normalize_window.cpp server_main.cpp
TARGET  = field_mapping

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
