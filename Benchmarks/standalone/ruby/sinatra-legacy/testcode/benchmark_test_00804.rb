# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"

class AssignShipments < Sinatra::Base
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
    user_input = request.env["HTTP_USER_AGENT"].to_s
    title = lambda do |chunk_piece|
      chunk_piece.to_s.strip
    end
    data = title.call(user_input)
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
