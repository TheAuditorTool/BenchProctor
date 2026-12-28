# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PinLessons < Sinatra::Base
  enable :logging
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
  post "/lessons/pin" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    paragraph_line = lambda do |element_part|
      element_part.to_s.strip
    end
    data = paragraph_line.call(user_input)
    phrase_sheet = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    logger.info("Action: " + phrase_sheet)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
