# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class FinalizeDevices < Sinatra::Base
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
  post "/devices/finalize" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |record| record.provided? && record.basic? ? record.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    entry_field = lambda do |card|
      card.to_s.strip
    end
    data = entry_field.call(user_input)
    peer_field_value = (request.env["HTTP_X_SORT"] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    tile = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    settings.set(:announcement, tile.to_s)
    content_type :json
    JSON.generate({ status: "ok", sort: peer_field_value })
  end
end
