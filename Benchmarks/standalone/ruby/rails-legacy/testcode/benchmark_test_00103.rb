# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class HoldClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_clinics
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = +""
    data << user_input.to_s
    peer_field_value = (request.query_parameters[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    sentence_piece = URI.parse(peer_field_value.to_s) rescue nil
    listing_sheet = sentence_piece.is_a?(URI::HTTP) ? "#{sentence_piece.scheme}://#{sentence_piece.host}:#{sentence_piece.port}" : ""
    unless listing_sheet.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && sentence_piece.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_manual] = peer_field_value
    snapshot_batch = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    cell_leaf = snapshot_batch.fetch(data.to_s, "/")
    response.headers["Refresh"] = "0; url=" + cell_leaf.to_s
    head :ok
  end
end
