# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class HoldFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_fleets
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    peer_field_value = (request.query_parameters[:next] || "/orders").to_s
    topic = peer_field_value.to_s
    unless topic.start_with?("/") && !topic.start_with?("//") && !topic.include?("\\") && !topic.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_next] = topic
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    render html: (page).html_safe
  end
end
