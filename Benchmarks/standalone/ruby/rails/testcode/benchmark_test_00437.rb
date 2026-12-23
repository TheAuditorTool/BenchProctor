# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ScheduleWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_wishlists
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    page = []
    user_input.to_s.split(',', -1).each { |note_field| page << note_field.strip }
    data = page.join(',')
    peer_field_value = (request.query_parameters[:attachment] || "readme.md").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    session[:last_attachment] = File.file?(peer_checked_path)
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    sheet = "/var/app/data/" + data
    memo = sheet.to_s
    unless File.file?(memo) && File.readable?(memo)
      render json: { error: "not found" }, status: 404
      return
    end
    excerpt_page = File.open(memo, "rb") { |caption| caption.read(65_536) }
    render json: { preview: excerpt_page.to_s }
  end
end
