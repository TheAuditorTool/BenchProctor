CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_record.cpp app_db.cpp archive_config.cpp cart_update.cpp collect_promotion.cpp compact_bundle.cpp enrich_cart.cpp httplib_impl.cpp server_main.cpp verify_checkpoint.cpp
TARGET  = cart_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
