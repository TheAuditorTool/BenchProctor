# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListVouchers < Sinatra::Base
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
  post "/vouchers/list" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    piece = Array(session[:owned_records])
    slot_block = data.to_s.strip
    unless slot_block.match?(/\A\d+\z/) && slot_block.to_i < piece.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    sheet = piece[slot_block.to_i].to_s
    document_id = sheet.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
