# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class CancelLoans < Sinatra::Base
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
  post Mustermann.new("/loans/cancel") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    peer_field_value = (params[:attachment] || "readme.md").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    summary = "/var/app/data/" + File.basename(data)
    caption_leaf = summary.to_s
    unless File.file?(caption_leaf) && File.readable?(caption_leaf)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    excerpt = File.open(caption_leaf, "rb") { |caption| caption.read(65_536) }
    content_type :json
    JSON.generate({ attachment: File.file?(peer_checked_path), preview: excerpt.to_s })
  end
end
