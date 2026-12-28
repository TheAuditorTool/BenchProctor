# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ShowQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_quotes
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    slot_record = Array(session[:owned_records])
    slot_part = data.to_s.strip
    unless slot_part.match?(/\A\d+\z/) && slot_part.to_i < slot_record.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    item_sheet = slot_record[slot_part.to_i].to_s
    document_id = item_sheet.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
