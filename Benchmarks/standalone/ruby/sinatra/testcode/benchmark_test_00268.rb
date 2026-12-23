# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"

class CreateTransfers < Sinatra::Base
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    entry = user_input.to_s.split(',', -1)
    column_leaf = []
    column_leaf << entry.shift.strip until entry.empty?
    data = column_leaf.join(',')
    digest = Digest::SHA256.hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
