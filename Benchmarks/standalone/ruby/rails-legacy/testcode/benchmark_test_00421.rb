# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "net/http"

class PauseBalancesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_balances
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    segment = []
    user_input.to_s.split(',', -1).each { |summary_row| segment << summary_row.strip }
    data = segment.join(',')
    peer_field_value = (request.query_parameters[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    section = URI.parse(peer_field_value.to_s) rescue nil
    topic_extent = section.is_a?(URI::HTTP) ? "#{section.scheme}://#{section.host}:#{section.port}" : ""
    unless topic_extent.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && section.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    delivery = Net::HTTP.post(URI(data.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { manual: peer_field_value, delivered: delivery.code.to_i }
  end
end
