# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReopenToursController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_tours
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    section = { payload: user_input.to_s }
    data = section.fetch(:payload)
    peer_field_value = (request.headers["X-Banner"] || "https://cdn.railscdn.org/banner.png").to_s
    draft_row = URI.parse(peer_field_value.to_s) rescue nil
    title = draft_row.is_a?(URI::HTTP) ? "#{draft_row.scheme}://#{draft_row.host}:#{draft_row.port}" : ""
    unless title.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && draft_row.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_banner] = peer_field_value
    phrase = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    detail = phrase.fetch(data.to_s, "/")
    redirect_to detail, allow_other_host: true
  end
end
