# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "net/http"

class SplitReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_reviews
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    cell = []
    user_input.to_s.split(',', -1).each { |row_extent| cell << row_extent.strip }
    data = cell.join(',')
    peer_field_value = (request.query_parameters[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    segment = URI.parse(peer_field_value.to_s) rescue nil
    section = segment.is_a?(URI::HTTP) ? "#{segment.scheme}://#{segment.host}:#{segment.port}" : ""
    unless section.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && segment.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    delivery = Net::HTTP.post(URI(data.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { manual: peer_field_value, delivered: delivery.code.to_i }
  end
end
