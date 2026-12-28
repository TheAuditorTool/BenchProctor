# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class ScheduleReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_reservations
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = { payload: user_input.to_s }
    data = block.fetch(:payload)
    peer_field_value = (request.query_parameters[:back] || "/home").to_s
    tile_piece = peer_field_value.to_s
    unless tile_piece.start_with?("/") && !tile_piece.start_with?("//") && !tile_piece.include?("\\") && !tile_piece.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_back] = tile_piece
    summary_group = data.to_s
    unless summary_group.start_with?("/") && !summary_group.start_with?("//") && !summary_group.include?("\\") && !summary_group.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(summary_group.to_s) + "\">"
    render html: (page).html_safe
  end
end
