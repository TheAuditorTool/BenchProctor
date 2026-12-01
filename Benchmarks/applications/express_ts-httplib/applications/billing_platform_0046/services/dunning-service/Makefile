CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp dunning_notice.cpp export_header.cpp httplib_impl.cpp normalize_record.cpp rotate_bundle.cpp rotate_receipt.cpp rotate_window.cpp server_main.cpp summarize_digest.cpp
TARGET  = dunning_notice

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
