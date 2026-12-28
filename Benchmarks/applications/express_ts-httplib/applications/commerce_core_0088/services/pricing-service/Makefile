CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_config.cpp export_record.cpp normalize_manifest.cpp price_quote.cpp prune_schedule.cpp reconcile_cart.cpp render_promotion.cpp server_main.cpp
TARGET  = price_quote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
