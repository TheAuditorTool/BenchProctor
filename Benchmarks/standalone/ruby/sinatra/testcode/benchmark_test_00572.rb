# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"

class TrackPickups < Sinatra::Base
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
  post Mustermann.new("/pickups/track") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    quote = user_input.to_s.split(',', -1)
    title_field = []
    title_field << quote.shift.strip until quote.empty?
    data = title_field.join(',')
    digest = Digest::MD5.hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
