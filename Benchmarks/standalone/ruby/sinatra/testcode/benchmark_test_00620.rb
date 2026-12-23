# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ResumeListings < Sinatra::Base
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
  post Mustermann.new("/listings/resume") do
    user_input = request.env["HTTP_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    phrase, text_slip = match.captures.map(&:to_i)
    content_type :json
    JSON.generate({ width: phrase, height: text_slip })
  end
end
