# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ConfirmCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_courses
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    quote = { payload: user_input.to_s }
    data = quote.fetch(:payload)
    peer_field_value = (request.headers["X-Banner"] || "https://cdn.railscdn.org/banner.png").to_s
    draft_group = URI.parse(peer_field_value.to_s) rescue nil
    detail = draft_group.is_a?(URI::HTTP) ? "#{draft_group.scheme}://#{draft_group.host}:#{draft_group.port}" : ""
    unless detail.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && draft_group.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_banner] = peer_field_value
    redirect_to data, allow_other_host: true
  end
end
