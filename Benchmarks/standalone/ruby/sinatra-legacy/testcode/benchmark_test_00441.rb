# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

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
  post "/shipments/assign" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    excerpt = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case excerpt
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (params[:label] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    sample_entry = "/var/app/data/" + File.basename(data)
    File.write(sample_entry, "data")
    content_type :json
    JSON.generate({ status: "ok", label: peer_field_value })
  end
end
