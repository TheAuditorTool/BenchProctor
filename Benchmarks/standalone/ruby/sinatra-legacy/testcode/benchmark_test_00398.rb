# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SettlePrices < Sinatra::Base
  enable :sessions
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
  post "/prices/settle" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = request.env["HTTP_X_DRAFTS"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    session[:last_drafts] = !peer_field_value.empty?
    sample_entry = Array(session[:owned_records])
    row_slip = data.to_s.strip
    unless row_slip.match?(/\A\d+\z/) && row_slip.to_i < sample_entry.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    strip_entry = sample_entry[row_slip.to_i].to_s
    document_id = strip_entry.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
