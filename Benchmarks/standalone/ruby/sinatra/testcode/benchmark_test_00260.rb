# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UpdateTerms < Sinatra::Base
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
  post "/" do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sheet = ->(notice_piece) { notice_piece.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = sheet.call(user_input)
    content_type :html
    stream do |out|
      out << "<div>" + data + "</div>"
    end
  end
end
