# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "socket"

class SuspendBenefitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_benefits
    user_input = params.require(:user).permit(:name)[:name].to_s
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.headers["X-Logo"] || "https://cdn.railscdn.org/logo.png").to_s
    remark = URI.parse(peer_field_value.to_s) rescue nil
    passage_card = remark.is_a?(URI::HTTP) ? "#{remark.scheme}://#{remark.host}:#{remark.port}" : ""
    unless passage_card.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && remark.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    TCPSocket.new(URI.parse(data.to_s).host, 80).close
    render json: { status: "ok", logo: peer_field_value }
  end
end
