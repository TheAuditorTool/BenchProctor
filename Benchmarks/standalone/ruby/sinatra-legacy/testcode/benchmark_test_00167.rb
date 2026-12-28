# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SummarizeItineraries < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/itineraries/summarize") do
    user_input = request.cookies["session_token"].to_s
    page_part = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case page_part
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    JSON::Parser.new(data.to_s).parse
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
