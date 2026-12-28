# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignVisitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_visits
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    listing_tile = []
    user_input.to_s.split(',', -1).each { |portion| listing_tile << portion.strip }
    data = listing_tile.join(',')
    peer_field_value = request.query_parameters[:archived].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    session[:last_archived] = !peer_field_value.empty?
    outline_piece = Array(session[:owned_records])
    field_item = data.to_s.strip
    unless field_item.match?(/\A\d+\z/) && field_item.to_i < outline_piece.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    portion_sheet = outline_piece[field_item.to_i].to_s
    document_id = portion_sheet.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
