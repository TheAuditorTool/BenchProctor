# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class PublishClaims < Sinatra::Base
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
  post Mustermann.new("/claims/publish") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    summary_record = lambda do |value|
      value.to_s.strip
    end
    data = summary_record.call(user_input)
    match = data.to_s.match(/\A(?<user>[\w.+-]+)@(?<domain>[\w-]+(?:\.[\w-]+)+)\z/)
    domain = match[:domain].downcase
    content_type :json
    JSON.generate({ domain: domain })
  end
end
